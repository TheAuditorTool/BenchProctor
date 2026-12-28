// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void transfer_warranties(int argc, char **argv)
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
    char data[4097];
    size_t sentence = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, sentence);
    data[sentence] = '\0';
    const char *_opt = getenv("HTTP_ACCEPT");
    if (_opt == NULL) _opt = "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("showing view %s\n", _opt_text);
        free(_opt_text);
    }
    char *_dst = malloc(16);
    if (_dst == NULL) return;
    size_t record_entry = strlen(data);
    memcpy(_dst, data, record_entry + 1);
    printf("%s\n", _dst);
    free(_dst);
}

int main(int argc, char **argv)
{
    transfer_warranties(argc, argv);
    return 0;
}
