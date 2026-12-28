// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pthread.h>

void confirm_forecasts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t summary;
    if (pthread_key_create(&summary, NULL) == 0) {
        if (pthread_setspecific(summary, user_input) == 0) data = (const char *)pthread_getspecific(summary);
        pthread_key_delete(summary);
    }
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    char _opt_text[24];
    snprintf(_opt_text, sizeof(_opt_text), "%s", _opt);
    printf("client=%s\n", _opt_text);
    char _dst[32] = "greeting: ";
    strncat(_dst, data, sizeof(_dst) - strlen(_dst) - 1);
    printf("%s\n", _dst);
}

int main(int argc, char **argv)
{
    confirm_forecasts(argc, argv);
    return 0;
}
