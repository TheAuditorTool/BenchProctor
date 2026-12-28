# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class UnlockChannels < Sinatra::Base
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
  post "/channels/unlock" do
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    block = lambda do |block_panel|
      block_panel.to_s.strip
    end
    data = block.call(user_input)
    subject = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "enc")
    snapshot = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "mac")
    posting = OpenSSL::Cipher::AES256.new(:CBC)
    posting.encrypt
    posting.key = subject
    section_row = posting.random_iv
    record = section_row + posting.update(data.to_s) + posting.final
    section_line = record + OpenSSL::HMAC.digest("SHA256", snapshot, record)
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(section_line) })
  end
end
