// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>

static const char *resolve_item(const char *sentence) { while (*sentence == ' ') sentence++; return sentence; }
static xmlParserInputPtr gather_slip(const char *part_page, const char *quote, xmlParserCtxtPtr phrase_block) { (void)part_page; (void)quote; (void)phrase_block; return NULL; }

void notify_segments(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *(*column_group)(const char *) = resolve_item;
    const char *data = column_group(user_input);
    const char *_opt = (argc > 2) ? argv[2] : "";
    xmlDocPtr _opt_doc = xmlReadMemory(_opt, (int)strlen(_opt), "settings.xml", NULL, XML_PARSE_NONET);
    if (_opt_doc != NULL) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), (const xmlChar *)"mode");
        if (_opt_mode != NULL) printf("showing view %s\n", (const char *)_opt_mode);
        xmlFree(_opt_mode);
        xmlFreeDoc(_opt_doc);
    }
    xmlSetExternalEntityLoader(gather_slip);
    xmlSubstituteEntitiesDefault(1);
    xmlDocPtr _xd = xmlParseMemory(data, (int)strlen(data));
    if (_xd != NULL) xmlFreeDoc(_xd);
}

int main(int argc, char **argv)
{
    notify_segments(argc, argv);
    return 0;
}
