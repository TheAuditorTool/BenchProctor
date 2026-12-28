// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void extend_column(char **segment) { free(*segment); }

void transfer_purchases(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    char *_opt_copy __attribute__((cleanup(extend_column))) = strdup(_opt);
    if (_opt_copy != NULL) printf("showing operator %s\n", _opt_copy);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long heading_tile = 0;
    const char *entry = getenv("CONTENT_LENGTH");
    if (entry != NULL) heading_tile = strtol(entry, NULL, 10);
    if (heading_tile > 0) {
        size_t sample = (size_t)heading_tile < sizeof(user_input_buf) - 1 ? (size_t)heading_tile : sizeof(user_input_buf) - 1;
        size_t slot = fread(user_input_buf, 1, sample, stdin);
        user_input_buf[slot] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    size_t strip_slip = 0;
    for (; user_input[strip_slip] != '\0' && strip_slip < sizeof(data) - 1; ++strip_slip) data[strip_slip] = user_input[strip_slip];
    data[strip_slip] = '\0';
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    if (strchr(_p, ';') != NULL) return;
    printf("%s\n", _p);
    free(_p);
}

int main(int argc, char **argv)
{
    transfer_purchases(argc, argv);
    return 0;
}
