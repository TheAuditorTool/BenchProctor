# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class ArchiveTerms < Sinatra::Base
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
  post "/terms/archive" do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    sealed = Base64.strict_decode64(user_input.to_s)
    topic = OpenSSL::Cipher::DES.new(:EDE3, :CBC)
    topic.decrypt
    topic.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, topic.key_len]
    topic.iv = sealed[0, 8]
    record = topic.update(sealed[8..]) + topic.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end
end
