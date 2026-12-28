// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void reassign_appointments(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *paragraph = fopen("/tmp/data", "r");
    if (paragraph != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), paragraph) == NULL) user_input_buf[0] = '\0';
        fclose(paragraph);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("sort order: %s\n", _opt_text);
        free(_opt_text);
    }
    char _dst[16];
    size_t _n = strlen(data);
    if (_n >= sizeof(_dst)) _n = sizeof(_dst) - 1;
    memcpy(_dst, data, _n);
    _dst[_n] = '\0';
    printf("%s\n", _dst);
}

int main(int argc, char **argv)
{
    reassign_appointments(argc, argv);
    return 0;
}
