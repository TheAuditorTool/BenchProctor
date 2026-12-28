# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class DuplicateMilestonesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def duplicate_milestones
    user_input = request.query_parameters[:q].to_s
    ActiveModel::Type::String.new.cast(user_input)
    segment = lambda do |note_record|
      note_record.to_s.strip
    end
    data = segment.call(user_input)
    response.set_cookie("__Secure-session", { value: data, secure: true, httponly: true, same_site: :strict })
    render json: { status: "ok" }
  end
end
