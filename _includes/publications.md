<h2 id="publications" class="publication-heading">Selected Publications</h2>

<div class="publications">
<ol class="bibliography">
{% for link in site.data.publications.main %}
<li class="pub-item">
  <div class="pub-row">
    <div class="abbr pub-media">
      {% if link.image %}<img src="{{ link.image }}" class="teaser img-fluid" alt="{{ link.title }} overview" width="208" height="120" loading="lazy" decoding="async" />{% endif %}
      {% if link.conference_short %}
      <div class="pub-labels">
        {% if link.badge == "span" %}<span class="badge">{{ link.conference_short }}</span>{% else %}<abbr class="badge">{{ link.conference_short }}</abbr>{% endif %}
      </div>
      {% endif %}
    </div>
    <div class="pub-details">
      <h3 class="title">{% if link.pdf %}<a href="{{ link.pdf }}" target="_blank" rel="noopener noreferrer">{{ link.title }}</a>{% elsif link.paper %}<a href="{{ link.paper }}" target="_blank" rel="noopener noreferrer">{{ link.title }}</a>{% elsif link.page %}<a href="{{ link.page }}" target="_blank" rel="noopener noreferrer">{{ link.title }}</a>{% else %}{{ link.title }}{% endif %}</h3>
      <div class="author">{{ link.authors | replace: "Hamza Farach", "<strong><u>Hamza Farach</u></strong>" }}</div>
      <div class="periodical">
        <em>{{ link.conference }}</em>
        {% if link.notes %}<span class="pub-note">{{ link.notes }}</span>{% endif %}
      </div>
      <div class="links">
        {% if link.paper %}<a href="{{ link.paper }}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">Paper</a>{% endif %}
        {% if link.page %}<a href="{{ link.page }}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">Project Page</a>{% endif %}
        {% if link.pdf %}<a href="{{ link.pdf }}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">PDF</a>{% endif %}
        {% if link.code %}<a href="{{ link.code }}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">Code</a>{% endif %}
        {% if link.bibtex %}<a href="{{ link.bibtex }}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">BibTeX</a>{% endif %}
      </div>
    </div>
  </div>
</li>
{% endfor %}
</ol>
</div>
