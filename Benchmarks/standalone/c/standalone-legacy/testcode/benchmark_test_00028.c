// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>

void suspend_allocations(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    xmlDocPtr _opt_doc = xmlReadMemory(_opt, (int)strlen(_opt), "settings.xml", NULL, XML_PARSE_NONET);
    if (_opt_doc != NULL) {
        if (xmlGetIntSubset(_opt_doc) == NULL) {
            xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), (const xmlChar *)"mode");
            if (_opt_mode != NULL) printf("showing locale %s\n", (const char *)_opt_mode);
            xmlFree(_opt_mode);
        }
        xmlFreeDoc(_opt_doc);
    }
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    size_t heading = 0;
    for (; user_input[heading] != '\0' && heading < sizeof(data) - 1; ++heading) data[heading] = user_input[heading];
    data[heading] = '\0';
    xmlSubstituteEntitiesDefault(1);
    xmlDocPtr _xd = xmlParseMemory(data, (int)strlen(data));
    if (_xd != NULL) xmlFreeDoc(_xd);
}

int main(int argc, char **argv)
{
    suspend_allocations(argc, argv);
    return 0;
}
