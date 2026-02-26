class Testing extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });

        const template = document.getElementById('task-template');
        this.shadowRoot.appendChild(template.content.cloneNode(true));

        this.itemTemplate = this.shadowRoot.getElementById('item-template');
        
        const saved = localStorage.getItem('tasks');
        this.tasks = saved ? JSON.parse(saved) : [];
    }

    connectedCallback() {
        this.list = this.shadowRoot.getElementById('list');
        this.input = this.shadowRoot.getElementById('input');
        
        const fragment = document.createDocumentFragment();
        this.tasks.forEach(t => fragment.appendChild(this.createTaskElement(t)));
        this.list.appendChild(fragment);

        this.shadowRoot.getElementById('add').onclick = () => this.addTask();
    }

    save() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }

    addTask() {
        const text = this.input.value.trim();
        if (!text) return;

        const newTask = { text: text, completed: false };
        this.tasks.push(newTask);
        
        this.list.appendChild(this.createTaskElement(newTask));
        this.save();
        this.input.value = "";
    }

    createTaskElement(task) {
        const clone = this.itemTemplate.content.cloneNode(true);
        const li = clone.querySelector('li');
        const span = clone.querySelector('span');
        const checkbox = clone.querySelector('input');
        const label = clone.querySelector('label');
        const delBtn = clone.querySelector('.del');

        label.textContent = task.text;
        checkbox.checked = task.completed;
        if (task.completed) span.classList.add('done');

        checkbox.onchange = (e) => {
            task.completed = e.target.checked;
            span.classList.toggle('done');
            this.save();
        };

        delBtn.onclick = () => {
            this.tasks = this.tasks.filter(item => item !== task);
            li.remove();
            this.save();
        };

        return clone;
    }
}

customElements.define('test-something', Testing);