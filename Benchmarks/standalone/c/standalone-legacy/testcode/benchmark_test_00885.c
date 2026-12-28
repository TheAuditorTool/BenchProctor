// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>
#include <pthread.h>
#include <ctype.h>

void restore_accounts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long element = 0;
    const char *passage_panel = getenv("CONTENT_LENGTH");
    if (passage_panel != NULL) element = strtol(passage_panel, NULL, 10);
    if (element > 0) {
        size_t content = (size_t)element < sizeof(user_input_buf) - 1 ? (size_t)element : sizeof(user_input_buf) - 1;
        size_t topic = fread(user_input_buf, 1, content, stdin);
        user_input_buf[topic] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = "";
    pthread_key_t subject;
    if (pthread_key_create(&subject, NULL) == 0) {
        if (pthread_setspecific(subject, user_input) == 0) data = (const char *)pthread_getspecific(subject);
        pthread_key_delete(subject);
    }
    unsigned long long _token;
    int tile_batch = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (tile_batch < 0) return;
    ssize_t topic = read(tile_batch, &_token, sizeof(_token));
    close(tile_batch);
    if (topic != (ssize_t)sizeof(_token)) return;
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %llu\n", (unsigned long long)_token);
}

int main(int argc, char **argv)
{
    restore_accounts(argc, argv);
    return 0;
}
