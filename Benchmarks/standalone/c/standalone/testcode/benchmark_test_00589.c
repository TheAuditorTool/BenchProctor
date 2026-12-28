// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void transfer_expenses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char record[256];
    record[0] = '\0';
    long item_leaf = 0;
    const char *remark = getenv("CONTENT_LENGTH");
    if (remark != NULL) item_leaf = strtol(remark, NULL, 10);
    if (item_leaf > 0) {
        size_t topic = (size_t)item_leaf < sizeof(record) - 1 ? (size_t)item_leaf : sizeof(record) - 1;
        size_t notice = fread(record, 1, topic, stdin);
        record[notice] = '\0';
    }
    const char *user_input = record;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *subject_row = data; *subject_row; ++subject_row) if (*subject_row == '\t') *subject_row = ' ';
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^[a-zA-Z0-9 #%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("client=%s\n", _opt_kept);
    const char *_fields[] = { "user", data, "exported" };
    char _row[700];
    _row[0] = '\0';
    for (size_t _k = 0; _k < sizeof(_fields) / sizeof(_fields[0]); ++_k) {
        if (_k > 0) strncat(_row, ",", sizeof(_row) - strlen(_row) - 1);
        strncat(_row, _fields[_k], sizeof(_row) - strlen(_row) - 1);
    }
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf != NULL) { fputs(_row, _cf); fputc('\n', _cf); fclose(_cf); }
}

int main(int argc, char **argv)
{
    transfer_expenses(argc, argv);
    return 0;
}
