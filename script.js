saved = JSON.parse(localStorage.getItem("save"))
tasks = []
taskInput = document.getElementById("task-input");
taskInputGroup = document.getElementById("task-input-group")
taskSubmit = document.getElementById("add-btn")
taskGroupList = document.getElementById("task-group-list")

taskSubmit.addEventListener('click', taskSave)

if (saved) {
    saved.forEach(element => {
        taskDisplay(element.task, element.group, element.isChecked)
    })
} else {
    tasks = []
}

function taskDisplay(task, group, isChecked) {
    groupId = "g" + group.replaceAll(" ", "-")
    addItem = document.createElement("li")
    addGroup = document.createElement("ul")
    addCheckbox = document.createElement("input")
    addDelete = document.createElement("button")
    addLabel = document.createElement("h5")
    addBundle = document.createElement("div")
    addGroup.className = "bg-[#E56D85] px-2 pb-2 max-w-xs break-words rounded-lg"
    addCheckbox.className = "accent-[#E56D85]"
    addGroup.id = groupId
    addCheckbox.type = "checkbox"
    addDelete.textContent = "✕"
    addBundle.className = "flex items-center gap-2 min-w-0"

    if (task && group) {
        tasks.push({task: task, group: group, isChecked: false})
        addLabel.textContent = task
        addLabel.className = "break-words min-w-0"

        addBundle.append(addCheckbox)
        addBundle.append(addLabel)

        addItem.className = "flex items-center justify-between w-full px-2 py-1 bg-pink-100 rounded-lg mt-2"
        addItem.append(addBundle)
        addItem.append(addDelete)

        if (isChecked) {
            addLabel.style = "text-decoration: line-through"
            addCheckbox.checked = true
        } 

        if (taskGroupList.querySelector(`#${groupId}`)) {
            document.getElementById(groupId).append(addItem)
        } else {
            addGroupTitle = document.createElement("h3")
            addGroupTitle.textContent = group
            addGroupTitle.className = "bg-pink-100  mt-2 rounded-lg px-2" 
            addGroup.append(addGroupTitle)
            addGroup.append(addItem)
            taskGroupList.append(addGroup)
        }

        localStorage.setItem("save",  JSON.stringify(tasks))
    }

    addDelete.addEventListener("click", taskDelete)
    addCheckbox.addEventListener("change", taskCheck)
}    

function taskSave() {
    task = taskInput.value
    group = taskInputGroup.value

    if (task && group) {
      taskDisplay(task, group)
      taskInput.value = ""
      taskInputGroup.value = ""
    }
}

function taskDelete() {
    item = this.parentElement
    group = item.parentElement
    this.parentElement.remove()

    if (group.children.length == 1) {
        group.remove()
    }

    tasks = tasks.filter(items => items.task !== item.children[0].children[1].textContent && items.group !== group.children[0].textContent)
    localStorage.setItem("save",  JSON.stringify(tasks))
}

function taskCheck() {
    item = this.parentElement.parentElement
    group = item.parentElement
    text = this.nextElementSibling

    if (this.checked) {
        tasks.forEach(element => {
            if (element.task == item.children[0].children[1].textContent && element.group == group.children[0].textContent) {
                element.isChecked = true
            }
        })
        text.style = "text-decoration: line-through"
    } else {
        text.style = ""
        tasks.forEach(element => {
            if (element.task == item.children[0].children[1].textContent && element.group == group.children[0].textContent) {
                element.isChecked = false
            }
        })
    }

    localStorage.setItem("save",  JSON.stringify(tasks))
}