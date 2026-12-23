CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = build_threshold.cpp enrich_carrier.cpp fetch_report.cpp load_schedule.cpp manifest_build.cpp reconcile_report.cpp server_main.cpp validate_label.cpp
TARGET  = manifest_build

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
