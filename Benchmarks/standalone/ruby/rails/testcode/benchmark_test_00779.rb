# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RateCoursesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_courses
    user_input = params[:id].to_s
    block = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case block
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    hasher = OpenSSL::Digest.new("MD5")
    hasher.update(data.to_s)
    digest = hasher.hexdigest
    render json: { digest: digest }
  end
end
