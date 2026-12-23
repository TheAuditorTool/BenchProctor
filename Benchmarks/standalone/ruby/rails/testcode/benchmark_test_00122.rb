# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ArchiveCartsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def archive_carts
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "#{user_input}"
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    summary = OpenSSL::Random.random_bytes(32)
    notice_batch = OpenSSL::Cipher::AES256.new(:GCM)
    notice_batch.encrypt
    notice_batch.key = summary[0, notice_batch.key_len]
    notice = notice_batch.random_iv
    notice_batch.auth_data = ""
    quote = notice + notice_batch.update(data.to_s) + notice_batch.final + notice_batch.auth_tag
    paragraph = partner.public_key.encrypt(summary, rsa_padding_mode: "oaep")
    render json: { envelope: Base64.strict_encode64(paragraph + quote) }
  end
end
