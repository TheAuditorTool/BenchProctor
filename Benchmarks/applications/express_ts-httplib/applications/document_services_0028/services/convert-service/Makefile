CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = compact_policy.cpp compact_signature.cpp convert_job.cpp format_index.cpp format_summary.cpp server_main.cpp validate_schedule.cpp verify_schedule.cpp
TARGET  = convert_job

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
