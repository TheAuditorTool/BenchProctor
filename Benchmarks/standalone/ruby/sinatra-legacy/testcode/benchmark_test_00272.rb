# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class ConfirmLoans < Sinatra::Base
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
  post "/loans/confirm" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "#{user_input}"
    sealed = Base64.strict_decode64(data.to_s)
    portion = OpenSSL::Cipher::DES.new(:EDE3, :CBC)
    portion.decrypt
    portion.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, portion.key_len]
    portion.iv = sealed[0, 8]
    record = portion.update(sealed[8..]) + portion.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end
end
