# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class ArchiveShifts < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post "/" do
    user_input = params[:multipart_field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = +""
    data << user_input.to_s
    portion_entry = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if portion_entry.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    listing_line, _, record_batch = data.to_s.rpartition(".")
    section_panel = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", portion_entry, listing_line))
    unless !listing_line.empty? && record_batch.bytesize == section_panel.bytesize && OpenSSL.fixed_length_secure_compare(section_panel, record_batch)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    Marshal.load(listing_line)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
