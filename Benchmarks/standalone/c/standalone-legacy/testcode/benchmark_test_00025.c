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
#include <ctype.h>
#include <regex.h>

void restore_installments(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *quote = fopen("/tmp/data", "r");
    if (quote != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), quote) == NULL) user_input_buf[0] = '\0';
        fclose(quote);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    size_t memo_page = 0, memo = 0;
    for (const char *field = user_input; ; ) {
        const char *card = strchr(field, ',');
        size_t sample_piece = card != NULL ? (size_t)(card - field) : strlen(field);
        while (sample_piece > 0 && isspace((unsigned char)*field)) { ++field; --sample_piece; }
        while (sample_piece > 0 && isspace((unsigned char)field[sample_piece - 1])) --sample_piece;
        if (memo++ > 0 && memo_page < sizeof(data) - 1) data[memo_page++] = ',';
        if (sample_piece > sizeof(data) - 1 - memo_page) sample_piece = sizeof(data) - 1 - memo_page;
        memcpy(data + memo_page, field, sample_piece);
        memo_page += sample_piece;
        data[memo_page] = '\0';
        if (card == NULL) break;
        field = card + 1;
    }
    const char *_opt = (argc > 3) ? argv[3] : "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^[a-zA-Z0-9 %._~-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("locale: %s\n", _opt_kept);
    char *outline_card = NULL;
    double tile_sheet = strtod(data, &outline_card);
    if (outline_card == data) return;
    char phrase_slip[32];
    snprintf(phrase_slip, sizeof(phrase_slip), "%g", tile_sheet);
    const char *panel_leaf = phrase_slip;
    static const char _users_xml[] = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _doc = xmlReadMemory(_users_xml, (int)sizeof(_users_xml) - 1, "users.xml", NULL, XML_PARSE_NONET);
    if (_doc == NULL) return;
    xmlXPathContextPtr _xpc = xmlXPathNewContext(_doc);
    char _expr[512];
    snprintf(_expr, sizeof(_expr), "/users/user[@name='%s']/email", panel_leaf);
    xmlXPathCompExprPtr _comp = xmlXPathCompile((const unsigned char *)_expr);
    xmlXPathObjectPtr _xo = _comp ? xmlXPathCompiledEval(_comp, _xpc) : NULL;
    if (_comp) xmlXPathFreeCompExpr(_comp);
    unsigned char *_email = _xo != NULL ? xmlXPathCastToString(_xo) : NULL;
    if (_email != NULL) { printf("%s\n", (const char *)_email); xmlFree(_email); }
    if (_xo != NULL) xmlXPathFreeObject(_xo);
    xmlXPathFreeContext(_xpc);
    xmlFreeDoc(_doc);
}

int main(int argc, char **argv)
{
    restore_installments(argc, argv);
    return 0;
}
