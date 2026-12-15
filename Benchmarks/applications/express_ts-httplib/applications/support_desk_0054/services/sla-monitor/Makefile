CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = enrich_schedule.cpp merge_profile.cpp publish_index.cpp render_roster.cpp rotate_roster.cpp server_main.cpp sla_check.cpp summarize_config.cpp
TARGET  = sla_check

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
