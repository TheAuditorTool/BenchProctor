// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void detail_budgets(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT");
    if (_opt == NULL) _opt = "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("showing view %s\n", _opt_text);
        free(_opt_text);
    }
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
    size_t subject = 0, fragment_piece = 0;
    for (const char *snapshot = user_input; ; ) {
        const char *portion = strchr(snapshot, ',');
        size_t topic = portion != NULL ? (size_t)(portion - snapshot) : strlen(snapshot);
        while (topic > 0 && isspace((unsigned char)*snapshot)) { ++snapshot; --topic; }
        while (topic > 0 && isspace((unsigned char)snapshot[topic - 1])) --topic;
        if (fragment_piece++ > 0 && subject < sizeof(data) - 1) data[subject++] = ',';
        if (topic > sizeof(data) - 1 - subject) topic = sizeof(data) - 1 - subject;
        memcpy(data + subject, snapshot, topic);
        subject += topic;
        data[subject] = '\0';
        if (portion == NULL) break;
        snapshot = portion + 1;
    }
    char *_dst = malloc(16);
    if (_dst == NULL) return;
    size_t _k = strnlen(data, 15);
    memcpy(_dst, data, _k);
    _dst[_k] = '\0';
    printf("%s\n", _dst);
    free(_dst);
}
