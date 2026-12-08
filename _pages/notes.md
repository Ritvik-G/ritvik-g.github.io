---
layout: page
permalink: /notes/
title: research notes
description: Essays, paper explainers, and working notes
nav: true
nav_order: 5
---

{% if site.posts.size == 0 %}
Notes are coming soon.
{% else %}
{% for post in site.posts %}
### [{{ post.title }}]({{ post.url | relative_url }})

{{ post.date | date: '%B %d, %Y' }}{% if post.categories.size > 0 %} · {{ post.categories | join: ', ' }}{% endif %}

{{ post.description }}
{% endfor %}
{% endif %}
