# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"
require "active_support"
require "active_support/message_encryptor"

class MergeJobs < Sinatra::Base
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
  post Mustermann.new("/jobs/merge") do
    user_input = request.env["HTTP_HOST"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    parts = []
    user_input.to_s.split(',', -1).each { |token| parts << token.strip }
    data = parts.join(',')
    key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, ActiveSupport::MessageEncryptor.key_len("aes-256-cbc")]
    encryptor = ActiveSupport::MessageEncryptor.new(key, cipher: "aes-256-cbc")
    sealed = encryptor.encrypt_and_sign(data.to_s)
    content_type :json
    JSON.generate({ sealed: sealed })
  end
end
