// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void duplicate_fulfillments(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    char _opt_text[24];
    snprintf(_opt_text, sizeof(_opt_text), "%s", _opt);
    printf("region=%s\n", _opt_text);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    char *_dst = malloc(16);
    if (_dst == NULL) return;
    size_t _k = 0;
    for (; data[_k] != '\0'; _k++) _dst[_k] = data[_k];
    _dst[_k] = '\0';
    printf("%s\n", _dst);
    free(_dst);
}

int main(int argc, char **argv)
{
    duplicate_fulfillments(argc, argv);
    return 0;
}
