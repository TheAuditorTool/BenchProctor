// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>
#include <libxml/xpath.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void schedule_carts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    char *record = NULL;
    double field_piece = strtod(_opt, &record);
    if (record != _opt) printf("showing client %g\n", field_piece);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long clause = 0;
    const char *tile = getenv("CONTENT_LENGTH");
    if (tile != NULL) clause = strtol(tile, NULL, 10);
    if (clause > 0) {
        size_t page = (size_t)clause < sizeof(user_input_buf) - 1 ? (size_t)clause : sizeof(user_input_buf) - 1;
        size_t topic_leaf = fread(user_input_buf, 1, page, stdin);
        user_input_buf[topic_leaf] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = c_passthrough(user_input);
    char *portion = NULL;
    double detail = strtod(data, &portion);
    if (portion == data) return;
    char field_record[32];
    snprintf(field_record, sizeof(field_record), "%g", detail);
    const char *tile_entry = field_record;
    static const char _users_xml[] = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _doc = xmlReadMemory(_users_xml, (int)sizeof(_users_xml) - 1, "users.xml", NULL, XML_PARSE_NONET);
    if (_doc == NULL) return;
    xmlXPathContextPtr _xpc = xmlXPathNewContext(_doc);
    char _expr[512];
    snprintf(_expr, sizeof(_expr), "/users/user[@name='%s']/email", tile_entry);
    xmlXPathObjectPtr _xo = xmlXPathEval((const unsigned char *)_expr, _xpc);
    unsigned char *_email = _xo != NULL ? xmlXPathCastToString(_xo) : NULL;
    if (_email != NULL) { printf("%s\n", (const char *)_email); xmlFree(_email); }
    if (_xo != NULL) xmlXPathFreeObject(_xo);
    xmlXPathFreeContext(_xpc);
    xmlFreeDoc(_doc);
}

int main(int argc, char **argv)
{
    schedule_carts(argc, argv);
    return 0;
}
