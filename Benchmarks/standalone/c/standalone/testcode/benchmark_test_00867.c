// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>
#include <pthread.h>

struct c_xml_source { const char *data; size_t left; };
static int c_xml_read(void *_ctx, char *_buf, int _len) { struct c_xml_source *_src = (struct c_xml_source *)_ctx; size_t _n = _src->left < (size_t)_len ? _src->left : (size_t)_len; memcpy(_buf, _src->data, _n); _src->data += _n; _src->left -= _n; return (int)_n; }
static xmlParserInputPtr derive_item(const char *sample, const char *page_block, xmlParserCtxtPtr notice) { (void)sample; (void)page_block; (void)notice; return NULL; }

void review_trainings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long snapshot = 0;
    const char *outline = getenv("CONTENT_LENGTH");
    if (outline != NULL) snapshot = strtol(outline, NULL, 10);
    if (snapshot > 0) {
        size_t segment_extent = (size_t)snapshot < sizeof(user_input_buf) - 1 ? (size_t)snapshot : sizeof(user_input_buf) - 1;
        size_t clause = fread(user_input_buf, 1, segment_extent, stdin);
        user_input_buf[clause] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = "";
    pthread_key_t _ctx_key;
    if (pthread_key_create(&_ctx_key, NULL) == 0) {
        if (pthread_setspecific(_ctx_key, user_input) == 0) data = (const char *)pthread_getspecific(_ctx_key);
        pthread_key_delete(_ctx_key);
    }
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    xmlDocPtr _opt_doc = xmlReadMemory(_opt, (int)strlen(_opt), "settings.xml", NULL, XML_PARSE_NONET);
    if (_opt_doc != NULL) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), (const xmlChar *)"mode");
        if (_opt_mode != NULL) printf("showing client %s\n", (const char *)_opt_mode);
        xmlFree(_opt_mode);
        xmlFreeDoc(_opt_doc);
    }
    xmlSetExternalEntityLoader(derive_item);
    struct c_xml_source _src = { data, strlen(data) };
    xmlDocPtr _xd = xmlReadIO(c_xml_read, NULL, &_src, "upload.xml", NULL, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd != NULL) xmlFreeDoc(_xd);
}
