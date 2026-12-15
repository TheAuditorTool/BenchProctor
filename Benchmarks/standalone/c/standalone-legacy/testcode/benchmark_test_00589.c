// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>

void reopen_deliveries(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    xmlParserCtxtPtr _pctx = xmlNewParserCtxt();
    if (_pctx == NULL) return;
    xmlDocPtr _doc = xmlCtxtReadMemory(_pctx, data, (int)strlen(data), "noname.xml", NULL, XML_PARSE_NOENT);
    if (_doc) xmlFreeDoc(_doc);
    xmlFreeParserCtxt(_pctx);
}
