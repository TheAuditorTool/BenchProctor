# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class TrackEnrollmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def track_enrollments
    user_input = request.headers["Origin"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    element = ->(section_column) { section_column.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = element.call(user_input)
    hasher = OpenSSL::Digest.new("SHA3-256")
    hasher.update(data.to_s)
    digest = hasher.hexdigest
    render json: { digest: digest }
  end
end
