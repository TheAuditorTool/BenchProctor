// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>

void unlock_donations(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    xmlDocPtr _opt_doc = xmlReadMemory(_opt, (int)strlen(_opt), "settings.xml", NULL, XML_PARSE_NONET);
    if (_opt_doc != NULL) {
        if (xmlGetIntSubset(_opt_doc) == NULL) {
            xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), (const xmlChar *)"mode");
            if (_opt_mode != NULL) printf("sort order: %s\n", (const char *)_opt_mode);
            xmlFree(_opt_mode);
        }
        xmlFreeDoc(_opt_doc);
    }
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    size_t notice = 0;
    for (; user_input[notice] != '\0' && notice < sizeof(data) - 1; ++notice) data[notice] = user_input[notice];
    data[notice] = '\0';
    xmlDocPtr _doc = xmlReadMemory(data, (int)strlen(data), "noname.xml", NULL, XML_PARSE_NONET);
    if (_doc != NULL && xmlGetIntSubset(_doc) != NULL) { xmlFreeDoc(_doc); _doc = NULL; }
    if (_doc) xmlFreeDoc(_doc);
}
