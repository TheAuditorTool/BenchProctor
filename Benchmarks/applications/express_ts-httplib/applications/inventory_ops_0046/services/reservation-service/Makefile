CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -pthread
SOURCES = archive_bundle.cpp fetch_allocation.cpp load_report.cpp load_roster.cpp reservation_hold.cpp rotate_profile.cpp server_main.cpp validate_checkpoint.cpp
TARGET  = reservation_hold

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
