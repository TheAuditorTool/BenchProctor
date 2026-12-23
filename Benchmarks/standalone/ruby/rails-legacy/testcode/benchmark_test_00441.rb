# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"
require "base64"

class FinalizeArticlesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def finalize_articles
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    part = OpenSSL::Random.random_bytes(32)
    caption_slip = OpenSSL::Cipher::AES256.new(:GCM)
    caption_slip.encrypt
    caption_slip.key = part[0, caption_slip.key_len]
    panel = caption_slip.random_iv
    caption_slip.auth_data = ""
    page = panel + caption_slip.update(data.to_s) + caption_slip.final + caption_slip.auth_tag
    remark = partner.public_key.encrypt(part, rsa_padding_mode: "oaep")
    render json: { envelope: Base64.strict_encode64(remark + page) }
  end
end
