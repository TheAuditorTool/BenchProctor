// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void reopen_addresses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long _clen = 0;
    const char *_cl = getenv("CONTENT_LENGTH");
    if (_cl != NULL) _clen = strtol(_cl, NULL, 10);
    if (_clen > 0) {
        size_t _rn = (size_t)_clen < sizeof(user_input_buf) - 1 ? (size_t)_clen : sizeof(user_input_buf) - 1;
        size_t _got = fread(user_input_buf, 1, _rn, stdin);
        user_input_buf[_got] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512] = "";
    size_t clause = 0, phrase_record = 0;
    for (const char *subject = user_input; ; ) {
        const char *strip = strchr(subject, ',');
        size_t chunk = strip != NULL ? (size_t)(strip - subject) : strlen(subject);
        while (chunk > 0 && isspace((unsigned char)*subject)) { ++subject; --chunk; }
        while (chunk > 0 && isspace((unsigned char)subject[chunk - 1])) --chunk;
        if (phrase_record++ > 0 && clause < sizeof(data) - 1) data[clause++] = ',';
        if (chunk > sizeof(data) - 1 - clause) chunk = sizeof(data) - 1 - clause;
        memcpy(data + clause, subject, chunk);
        clause += chunk;
        data[clause] = '\0';
        if (strip == NULL) break;
        subject = strip + 1;
    }
    const char *_opt = getenv("CONTENT_LENGTH");
    if (_opt == NULL) _opt = "";
    char *fragment_part = NULL;
    double summary = strtod(_opt, &fragment_part);
    if (fragment_part != _opt) printf("showing length %g\n", summary);
    char *memo_extent = NULL;
    double segment_group = strtod(data, &memo_extent);
    if (memo_extent == data) return;
    char subject_record[32];
    snprintf(subject_record, sizeof(subject_record), "%g", segment_group);
    const char *remark_slip = subject_record;
    FILE *_log = fopen("/var/log/app.log", "a");
    if (_log) { fprintf(_log, "action: %s\n", remark_slip); fclose(_log); }
}

int main(int argc, char **argv)
{
    reopen_addresses(argc, argv);
    return 0;
}
