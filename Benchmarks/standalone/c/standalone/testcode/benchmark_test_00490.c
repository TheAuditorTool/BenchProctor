// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>
#include <regex.h>

struct c_xml_source { const char *data; size_t left; };
static int c_xml_read(void *_ctx, char *_buf, int _len) { struct c_xml_source *_src = (struct c_xml_source *)_ctx; size_t _n = _src->left < (size_t)_len ? _src->left : (size_t)_len; memcpy(_buf, _src->data, _n); _src->data += _n; _src->left -= _n; return (int)_n; }

void assign_guests(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t _rx;
    regmatch_t _rxm[2];
    if (regcomp(&_rx, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&_rx, user_input, 2, _rxm, 0) == 0 && _rxm[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(_rxm[1].rm_eo - _rxm[1].rm_so), user_input + _rxm[1].rm_so);
        regfree(&_rx);
    }
    struct c_xml_source _src = { data, strlen(data) };
    xmlDocPtr _xd = xmlReadIO(c_xml_read, NULL, &_src, "upload.xml", NULL, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd != NULL) xmlFreeDoc(_xd);
}
