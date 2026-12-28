# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class HoldRegistrations < Sinatra::Base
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
  post "/registrations/hold" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    note = OpenSSL::Cipher.new("des-ede3-cbc")
    note.encrypt
    note.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, note.key_len]
    text_stack = note.random_iv
    page = text_stack + note.update(data.to_s) + note.final
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(page) })
  end
end
