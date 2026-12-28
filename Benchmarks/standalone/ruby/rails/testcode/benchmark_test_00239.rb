# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class UnlockAssetsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def unlock_assets
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s[0, 1_048_576]
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    title = OpenSSL::Random.random_bytes(32)
    posting_block = OpenSSL::Cipher::AES256.new(:GCM)
    posting_block.encrypt
    posting_block.key = title[0, posting_block.key_len]
    caption = posting_block.random_iv
    posting_block.auth_data = ""
    phrase = caption + posting_block.update(data.to_s) + posting_block.final + posting_block.auth_tag
    memo_field = partner.public_key.encrypt(title, rsa_padding_mode: "oaep")
    render json: { envelope: Base64.strict_encode64(memo_field + phrase) }
  end
end
