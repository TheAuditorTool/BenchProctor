# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "redcarpet"

class PauseBenefitsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pause_benefits
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    column = []
    user_input.to_s.split(',', -1).each { |fragment_row| column << fragment_row.strip }
    data = column.join(',')
    processed = Redcarpet::Markdown.new(Redcarpet::Render::HTML.new(filter_html: true, no_styles: true, safe_links_only: true)).render(data)
    render inline: "<p><%= raw comment %></p>", locals: { comment: processed }
  end
end
