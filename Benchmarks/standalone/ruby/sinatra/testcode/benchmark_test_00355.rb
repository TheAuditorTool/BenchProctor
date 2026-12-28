# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"
require "active_support"
require "active_support/message_encryptor"

class SuspendInstallments < Sinatra::Base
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
  post Mustermann.new("/installments/suspend") do
    user_input = params[:field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = format("%<value>s", value: user_input)
    segment = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, ActiveSupport::MessageEncryptor.key_len("des-ede3-cbc")]
    block_record = ActiveSupport::MessageEncryptor.new(segment, cipher: "des-ede3-cbc")
    sealed = block_record.encrypt_and_sign(data.to_s)
    content_type :json
    JSON.generate({ sealed: sealed })
  end
end
