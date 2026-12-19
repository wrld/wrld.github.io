{% assign publication_years = site.data.publications.main | group_by: "year" | sort: "name" | reverse %}

<div class="publication-section" id="publications" aria-labelledby="publications-heading">
  <h2 id="publications-heading">Publications</h2>

  <div class="publication-controls" hidden>
    <div class="publication-filters" role="group" aria-label="Filter publications">
      <button type="button" data-publication-filter="all" aria-pressed="true" aria-controls="publication-results">All</button>
      <button type="button" data-publication-filter="featured" aria-pressed="false" aria-controls="publication-results">Featured Papers</button>
      {% for topic in site.data.publications.topics %}
      <button type="button" data-publication-filter="{{ topic.id | escape }}" aria-pressed="false" aria-controls="publication-results">{{ topic.label | escape }}</button>
      {% endfor %}
    </div>
    <p class="publication-count" role="status" aria-atomic="true"></p>
  </div>

  <ul class="publication-list" id="publication-results" role="list">
    {% for year in publication_years %}
    {% for publication in year.items %}
    {% assign paper_link = publication.paper | default: publication.pdf %}
    {% assign title_link = publication.title_link | default: paper_link | default: publication.page %}
    {% capture abstract_id %}abstract-{{ forloop.parentloop.index }}-{{ forloop.index }}{% endcapture %}
    <li class="publication{% if publication.image %} publication-with-image{% endif %}"
        data-topics="{{ publication.topics | join: ' ' | escape }}"{% if publication.featured == true %} data-featured{% endif %}>
      {% if publication.image %}
      {% assign image_path = publication.image | remove_first: "./" %}
      <a class="publication-thumbnail" href="{{ image_path | relative_url }}" target="_blank" rel="noopener"
         aria-label="View full figure for {{ publication.title | escape }} (opens in a new tab)">
        <img class="publication-image" src="{{ image_path | relative_url }}" alt="" loading="lazy" decoding="async">
        {% if publication.conference_short %}
        <span class="publication-thumbnail-venue" aria-hidden="true">{{ publication.conference_short | escape }}</span>
        {% endif %}
      </a>
      {% endif %}

      <div>
        <h3 class="publication-title">
          {% if title_link %}
          <a href="{{ title_link | escape }}">{{ publication.title | escape }}</a>
          {% else %}
          {{ publication.title | escape }}
          {% endif %}
        </h3>
        <p class="publication-authors">{{ publication.authors }}</p>
        {% if publication.author_note %}
        <p class="publication-author-note">{{ publication.author_note | escape }}</p>
        {% endif %}
        <p class="publication-venue">
          <em>{{ publication.conference }}{% if publication.year %}, {{ publication.year | escape }}{% endif %}</em>
          {% if publication.status %}<span class="publication-status">{{ publication.status | escape }}</span>{% endif %}
          {% if publication.notes %}<span class="publication-status">{{ publication.notes | escape }}</span>{% endif %}
        </p>

        {% if paper_link or publication.preprint or publication.code or publication.page or publication.data or publication.bibtex or publication.others or publication.abstract_summary %}
        <div class="publication-links">
          {% if paper_link %}<a href="{{ paper_link | escape }}">Paper</a>{% endif %}
          {% if publication.preprint %}<a href="{{ publication.preprint | escape }}">arXiv</a>{% endif %}
          {% if publication.code %}<a href="{{ publication.code | escape }}">Code</a>{% endif %}
          {% if publication.page %}<a href="{{ publication.page | escape }}">Project</a>{% endif %}
          {% if publication.data %}<a href="{{ publication.data | escape }}">Data</a>{% endif %}
          {% if publication.bibtex %}<a href="{{ publication.bibtex | escape }}">BibTeX</a>{% endif %}
          {% if publication.abstract_summary %}
          <button type="button" class="publication-abstract-toggle" aria-expanded="false" aria-controls="{{ abstract_id }}" hidden>Abstract</button>
          {% endif %}
          {{ publication.others }}
        </div>
        {% endif %}

        {% if publication.abstract_summary %}
        <details class="publication-abstract" id="{{ abstract_id }}">
          <summary>Abstract</summary>
          <div class="publication-abstract-body">
            <p><strong>Summary</strong> {{ publication.abstract_summary | escape }}</p>
            {% if publication.abstract_url %}
            <a href="{{ publication.abstract_url | escape }}">Read the original abstract</a>
            {% endif %}
          </div>
        </details>
        {% endif %}
      </div>
    </li>
    {% endfor %}
    {% endfor %}
  </ul>
</div>
