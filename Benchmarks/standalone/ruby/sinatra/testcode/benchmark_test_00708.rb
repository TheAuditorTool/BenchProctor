# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class TrackVendors < Sinatra::Base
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
  post "/vendors/track" do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    segment = user_input.to_s.split(',', -1)
    summary_part = []
    summary_part << segment.shift.strip until segment.empty?
    data = summary_part.join(',')
    note = OpenSSL::Cipher.new("des-ede3-cbc")
    note.encrypt
    note.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, note.key_len]
    row = note.random_iv
    panel = row + note.update(data.to_s) + note.final
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(panel) })
  end
end
