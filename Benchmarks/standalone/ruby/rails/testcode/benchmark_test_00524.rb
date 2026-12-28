# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ConfirmDepartmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def confirm_departments
    user_input = cookies[:session_token].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.split(/[ \t]+/).join(" ")
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    caption = OpenSSL::Random.random_bytes(32)
    notice_panel = OpenSSL::HMAC.digest("SHA256", caption, "enc")
    summary = OpenSSL::HMAC.digest("SHA256", caption, "mac")
    column = OpenSSL::Cipher::AES.new(256, :CBC)
    column.encrypt
    column.key = notice_panel
    chunk_slip = column.random_iv
    strip_row = chunk_slip + column.update(data.to_s) + column.final
    element_row = strip_row + OpenSSL::HMAC.digest("SHA256", summary, strip_row)
    content_page = partner.public_key.encrypt(caption, rsa_padding_mode: "oaep")
    render json: { envelope: Base64.strict_encode64(content_page + element_row) }
  end
end
