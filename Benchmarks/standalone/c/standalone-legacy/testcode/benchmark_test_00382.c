// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>

struct c_xml_source { const char *data; size_t left; };
static int c_xml_read(void *_ctx, char *_buf, int _len) { struct c_xml_source *_src = (struct c_xml_source *)_ctx; size_t _n = _src->left < (size_t)_len ? _src->left : (size_t)_len; memcpy(_buf, _src->data, _n); _src->data += _n; _src->left -= _n; return (int)_n; }

void reconcile_suppliers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    xmlDocPtr _opt_doc = xmlReadMemory(_opt, (int)strlen(_opt), "settings.xml", NULL, XML_PARSE_NONET);
    if (_opt_doc != NULL) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), (const xmlChar *)"mode");
        if (_opt_mode != NULL) printf("client=%s\n", (const char *)_opt_mode);
        xmlFree(_opt_mode);
        xmlFreeDoc(_opt_doc);
    }
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long tile = 0;
    const char *block_unit = getenv("CONTENT_LENGTH");
    if (block_unit != NULL) tile = strtol(block_unit, NULL, 10);
    if (tile > 0) {
        size_t entry = (size_t)tile < sizeof(user_input_buf) - 1 ? (size_t)tile : sizeof(user_input_buf) - 1;
        size_t outline_row = fread(user_input_buf, 1, entry, stdin);
        user_input_buf[outline_row] = '\0';
    }
    const char *user_input = user_input_buf;
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    struct c_xml_source _src = { data, strlen(data) };
    xmlDocPtr _xd = xmlReadIO(c_xml_read, NULL, &_src, "upload.xml", NULL, XML_PARSE_NONET);
    if (_xd != NULL) xmlFreeDoc(_xd);
}

int main(int argc, char **argv)
{
    reconcile_suppliers(argc, argv);
    return 0;
}
