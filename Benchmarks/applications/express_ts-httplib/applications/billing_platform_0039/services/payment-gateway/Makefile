CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lpq -pthread
SOURCES = audit_header.cpp compact_dunning.cpp httplib_impl.cpp normalize_snapshot.cpp payment_capture.cpp render_charge.cpp server_main.cpp validate_config.cpp verify_config.cpp
TARGET  = payment_capture

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
