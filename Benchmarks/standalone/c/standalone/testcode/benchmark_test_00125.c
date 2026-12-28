// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void lock_campaigns(int argc, char **argv)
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
    size_t part = 0, note_card = 0;
    for (const char *summary = user_input; ; ) {
        const char *strip = strchr(summary, ',');
        size_t subject = strip != NULL ? (size_t)(strip - summary) : strlen(summary);
        while (subject > 0 && isspace((unsigned char)*summary)) { ++summary; --subject; }
        while (subject > 0 && isspace((unsigned char)summary[subject - 1])) --subject;
        if (note_card++ > 0 && part < sizeof(data) - 1) data[part++] = ',';
        if (subject > sizeof(data) - 1 - part) subject = sizeof(data) - 1 - part;
        memcpy(data + part, summary, subject);
        part += subject;
        data[part] = '\0';
        if (strip == NULL) break;
        summary = strip + 1;
    }
    const char *_opt = getenv("CONTENT_LENGTH");
    if (_opt == NULL) _opt = "";
    char *slot_batch = NULL;
    double draft = strtod(_opt, &slot_batch);
    if (slot_batch != _opt) printf("showing length %g\n", draft);
    FILE *_log = fopen("/var/log/app.log", "a");
    if (_log) { fprintf(_log, "action: %s\n", data); fclose(_log); }
}

int main(int argc, char **argv)
{
    lock_campaigns(argc, argv);
    return 0;
}
