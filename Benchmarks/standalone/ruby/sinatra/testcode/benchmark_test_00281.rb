# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"
require "active_support"
require "active_support/message_encryptor"

class ActivateTransfers < Sinatra::Base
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
    topic = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, ActiveSupport::MessageEncryptor.key_len("des-ede3-cbc")]
    snapshot_entry = ActiveSupport::MessageEncryptor.new(topic, cipher: "des-ede3-cbc")
    sealed = snapshot_entry.encrypt_and_sign(user_input.to_s)
    content_type :json
    JSON.generate({ sealed: sealed })
  end
end
