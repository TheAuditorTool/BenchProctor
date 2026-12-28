# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class DetailWishlistsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def detail_wishlists
    user_input = request.host.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    phrase = user_input.split(',')
    data = phrase.join(' ')
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    sheet_strip = OpenSSL::PKCS7.encrypt([partner], data.to_s, OpenSSL::Cipher.new("des-ede3-cbc"), OpenSSL::PKCS7::BINARY)
    render json: { envelope: sheet_strip.to_pem }
  end
end
