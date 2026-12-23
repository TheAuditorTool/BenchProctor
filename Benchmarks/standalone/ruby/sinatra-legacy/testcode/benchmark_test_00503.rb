# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"
require "yaml"

class CloseCredits < Sinatra::Base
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
  post Mustermann.new("/credits/close") do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |cell| cell.provided? && cell.basic? ? cell.username : "" }.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    heading_strip = -> { user_input.to_s.strip }
    data = heading_strip.call
    piece = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if piece.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    draft, _, listing = data.to_s.rpartition(".")
    slot_group = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", piece, draft))
    unless !draft.empty? && listing.bytesize == slot_group.bytesize && OpenSSL.fixed_length_secure_compare(slot_group, listing)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    YAML.unsafe_load(draft)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
