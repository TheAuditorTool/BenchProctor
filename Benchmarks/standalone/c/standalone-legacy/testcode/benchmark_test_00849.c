// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>

static const char *rework_row(const char *quote) { while (*quote == ' ') quote++; return quote; }
static xmlParserInputPtr prepare_row(const char *draft_page, const char *sentence, xmlParserCtxtPtr page) { (void)draft_page; (void)sentence; (void)page; return NULL; }

void lock_periods(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/tmp/data", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *data = rework_row(user_input);
    const char *_opt = (argc > 2) ? argv[2] : "";
    xmlDocPtr _opt_doc = xmlReadMemory(_opt, (int)strlen(_opt), "settings.xml", NULL, XML_PARSE_NONET);
    if (_opt_doc != NULL) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), (const xmlChar *)"mode");
        if (_opt_mode != NULL) printf("view=%s\n", (const char *)_opt_mode);
        xmlFree(_opt_mode);
        xmlFreeDoc(_opt_doc);
    }
    xmlSetExternalEntityLoader(prepare_row);
    xmlDocPtr _doc = xmlReadMemory(data, (int)strlen(data), "noname.xml", NULL, XML_PARSE_NOENT);
    if (_doc) xmlFreeDoc(_doc);
}
