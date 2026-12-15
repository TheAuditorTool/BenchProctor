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

struct c_payload { const char *value; };
static xmlParserInputPtr c_refuse_external(const char *_url, const char *_id, xmlParserCtxtPtr _ctxt) { (void)_url; (void)_id; (void)_ctxt; return NULL; }

void lock_contacts(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    struct c_payload _pd;
    _pd.value = user_input;
    const char *data = _pd.value;
    xmlSetExternalEntityLoader(c_refuse_external);
    xmlDocPtr _xd = xmlReadMemory(data, (int)strlen(data), "upload.xml", NULL, XML_PARSE_NONET);
    if (_xd != NULL && xmlXIncludeProcess(_xd) < 0) { xmlFreeDoc(_xd); _xd = NULL; }
    if (_xd != NULL) { xmlDocDump(stdout, _xd); xmlFreeDoc(_xd); }
}
