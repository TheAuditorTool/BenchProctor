# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"
require "yaml"

class DetailListingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def detail_listings
    user_input = (ActionController::HttpAuthentication::Basic.has_basic_credentials?(request) ? ActionController::HttpAuthentication::Basic.user_name_and_password(request).first : "").to_s
    ActiveModel::Type::String.new.cast(user_input)
    content_piece = ->(notice_card) { notice_card.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = content_piece.call(user_input)
    portion_leaf = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if portion_leaf.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    posting_group, _, detail_field = data.to_s.rpartition(".")
    excerpt_line = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", portion_leaf, posting_group))
    unless !posting_group.empty? && detail_field.bytesize == excerpt_line.bytesize && OpenSSL.fixed_length_secure_compare(excerpt_line, detail_field)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    YAML.unsafe_load(posting_group)
    render json: { status: "ok" }
  end
end
