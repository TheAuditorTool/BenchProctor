# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "sanitize"
require "stringio"

class TrackMilestonesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def track_milestones
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    peer_field_value = request.query_parameters[:heading].to_s
    unless peer_field_value.empty?
      render inline: "<h2><%= heading %></h2>", locals: { heading: peer_field_value }
      return
    end
    processed = Sanitize.fragment(data, Sanitize::Config::BASIC)
    page = StringIO.new
    page.write("<section class=\"bio\">", processed.to_s, "</section>")
    render html: (page.string).html_safe
  end
end
