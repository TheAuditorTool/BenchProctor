# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "digest"

class RestoreClinicsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def restore_clinics
    user_input = (params[:variables] || {})[:input].to_s
    remark = user_input.to_s.split(',', -1)
    card_sheet = []
    card_sheet << remark.shift.strip until remark.empty?
    data = card_sheet.join(',')
    digest = Digest::MD5.hexdigest(data.to_s)
    render json: { digest: digest }
  end
end
