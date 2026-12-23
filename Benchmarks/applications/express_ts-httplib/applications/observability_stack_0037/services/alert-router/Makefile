CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = alert_route.cpp archive_config.cpp archive_schedule.cpp merge_policy.cpp normalize_window.cpp reconcile_batch.cpp rotate_config.cpp server_main.cpp validate_roster.cpp
TARGET  = alert_route

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
