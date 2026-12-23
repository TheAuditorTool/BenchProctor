# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "cgi"

class ReassignProjectsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reassign_projects
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = CGI.unescape(user_input)
    head :see_other, location: data
  end
end
