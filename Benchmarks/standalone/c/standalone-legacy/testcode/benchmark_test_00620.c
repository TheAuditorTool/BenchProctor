// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>
#include <libxml/xinclude.h>

struct dossier_page { const char *sentence; };
static const char *reshape_item(const struct dossier_page *title_page) { const char *subject = title_page->sentence; while (*subject == ' ') subject++; return subject; }

void show_badges(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    struct dossier_page quote = { user_input };
    const char *data = reshape_item(&quote);
    xmlDocPtr _xd = xmlReadMemory(data, (int)strlen(data), "upload.xml", NULL, XML_PARSE_NONET);
    if (_xd != NULL && xmlXIncludeProcess(_xd) < 0) { xmlFreeDoc(_xd); _xd = NULL; }
    if (_xd != NULL) { xmlDocDump(stdout, _xd); xmlFreeDoc(_xd); }
}

int main(int argc, char **argv)
{
    show_badges(argc, argv);
    return 0;
}
