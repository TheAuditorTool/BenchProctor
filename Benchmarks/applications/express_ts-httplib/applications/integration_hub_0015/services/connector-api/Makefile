CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lxml2 -pthread
SOURCES = annotate_policy.cpp collect_snapshot.cpp connector_invoke.cpp load_header.cpp merge_profile.cpp reconcile_schedule.cpp rotate_threshold.cpp server_main.cpp verify_window.cpp
TARGET  = connector_invoke

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
