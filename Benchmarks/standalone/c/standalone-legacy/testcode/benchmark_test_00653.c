// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void suspend_terms(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    const char *data = "";
    pthread_key_t paragraph;
    if (pthread_key_create(&paragraph, NULL) == 0) {
        if (pthread_setspecific(paragraph, user_input) == 0) data = (const char *)pthread_getspecific(paragraph);
        pthread_key_delete(paragraph);
    }
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = getenv("APP_LOCALE");
    printf(_opt_layouts[_opt_lang != NULL && strncmp(_opt_lang, "de", 2) == 0], _opt);
    char _msg[256];
    snprintf(_msg, sizeof(_msg), data);
    puts(_msg);
}

int main(int argc, char **argv)
{
    suspend_terms(argc, argv);
    return 0;
}
