// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void schedule_dispatches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long segment = 0;
    const char *subject_record = getenv("CONTENT_LENGTH");
    if (subject_record != NULL) segment = strtol(subject_record, NULL, 10);
    if (segment > 0) {
        size_t column = (size_t)segment < sizeof(user_input_buf) - 1 ? (size_t)segment : sizeof(user_input_buf) - 1;
        size_t entry = fread(user_input_buf, 1, column, stdin);
        user_input_buf[entry] = '\0';
    }
    const char *user_input = user_input_buf;
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    const char *_sig = strrchr(data, '.');
    if (_sig == NULL) return;
    size_t _claims_len = (size_t)(_sig - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
