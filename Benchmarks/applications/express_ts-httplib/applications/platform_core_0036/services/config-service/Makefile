CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = collect_schedule.cpp compact_manifest.cpp config_rollout.cpp load_schedule.cpp render_checkpoint.cpp server_main.cpp validate_manifest.cpp verify_schedule.cpp
TARGET  = config_rollout

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
