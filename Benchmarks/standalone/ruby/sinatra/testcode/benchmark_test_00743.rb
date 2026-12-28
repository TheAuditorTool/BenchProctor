# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"
require "active_support"
require "active_support/message_encryptor"

class ScheduleDeposits < Sinatra::Base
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
  post "/deposits/schedule" do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    extent = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, ActiveSupport::MessageEncryptor.key_len("des-ede3-cbc")]
    note_entry = ActiveSupport::MessageEncryptor.new(extent, cipher: "des-ede3-cbc")
    sealed = note_entry.encrypt_and_sign(data.to_s)
    content_type :json
    JSON.generate({ sealed: sealed })
  end
end
