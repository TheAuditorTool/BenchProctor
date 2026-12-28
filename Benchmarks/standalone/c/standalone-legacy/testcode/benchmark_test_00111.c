// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>
#include <ctype.h>

void list_bookings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long subject = 0;
    const char *notice_line = getenv("CONTENT_LENGTH");
    if (notice_line != NULL) subject = strtol(notice_line, NULL, 10);
    if (subject > 0) {
        size_t memo = (size_t)subject < sizeof(user_input_buf) - 1 ? (size_t)subject : sizeof(user_input_buf) - 1;
        size_t content = fread(user_input_buf, 1, memo, stdin);
        user_input_buf[content] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = "";
    pthread_key_t topic;
    if (pthread_key_create(&topic, NULL) == 0) {
        if (pthread_setspecific(topic, user_input) == 0) data = (const char *)pthread_getspecific(topic);
        pthread_key_delete(topic);
    }
    srand48((long)time(NULL));
    long _token = (long)(drand48() * 1000000.0);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %llu\n", (unsigned long long)_token);
}

int main(int argc, char **argv)
{
    list_bookings(argc, argv);
    return 0;
}
